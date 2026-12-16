import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, MoreThan, Repository } from 'typeorm';
import { CarView } from './car-view.entity';
import { Car } from './car.entity';
import { User, UserRole } from '../users/user.entity';

export interface CreateCarViewData {
  carId: string;
  userId?: string;
  ipAddress?: string;
  userAgent?: string;
  referrer?: string;
  sessionId?: string;
  countryCode?: string;
  city?: string;
}

@Injectable()
export class CarViewsService {
  constructor(
    @InjectRepository(CarView)
    private readonly carViewRepository: Repository<CarView>,
    @InjectRepository(Car)
    private readonly carRepository: Repository<Car>,
  ) {}

  /**
   * Store a view and add it to the listing's counter. Signed-in visitors count
   * once per listing, anonymous ones once per address per day, owners never.
   */
  async recordView(viewData: CreateCarViewData): Promise<CarView | null> {
    const { carId, userId, ipAddress } = viewData;
    const car = await this.carRepository.findOne({
      where: { id: carId },
      select: { id: true, sellerId: true },
      loadEagerRelations: false,
    });
    if (!car) {
      throw new NotFoundException(`Car with ID ${carId} not found`);
    }
    if (userId && car.sellerId === userId) {
      return null;
    }

    if (userId) {
      const seen = await this.carViewRepository.findOne({ where: { carId, userId } });
      if (seen) {
        // Keeps the user's view history ordered by their latest visit
        await this.carViewRepository.update(seen.id, { createdAt: new Date() });
        return this.carViewRepository.findOne({ where: { id: seen.id } });
      }
    } else if (ipAddress) {
      const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const seen = await this.carViewRepository.findOne({
        where: { carId, ipAddress, userId: IsNull(), createdAt: MoreThan(since) },
      });
      if (seen) return seen;
    }

    let saved: CarView;
    try {
      saved = await this.carViewRepository.save(this.carViewRepository.create(viewData));
    } catch (err) {
      // The same signed-in user opened the listing twice at once
      if (userId && err?.code === '23505') {
        return this.carViewRepository.findOne({ where: { carId, userId } });
      }
      throw err;
    }
    // Raw SQL on purpose: the ORM would also bump updatedAt, which the dealer
    // reports read as the date a listing was sold.
    await this.carRepository.query('UPDATE cars SET "viewCount" = "viewCount" + 1 WHERE id = $1', [carId]);
    return saved;
  }

  async getViewsByCarId(carId: string, user: User): Promise<CarView[]> {
    const car = await this.carRepository.findOne({ where: { id: carId } });
    if (!car) {
      throw new NotFoundException(`Car with ID ${carId} not found`);
    }
    if (car.sellerId !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only view views for your own cars');
    }

    return this.carViewRepository.find({
      where: { carId },
      order: { createdAt: 'DESC' },
      relations: ['user'],
    });
  }

  async getViewCountByCarId(carId: string): Promise<number> {
    return this.carViewRepository.count({
      where: { carId },
    });
  }

  async getUniqueViewCountByCarId(carId: string): Promise<number> {
    const result = await this.carViewRepository
      .createQueryBuilder('view')
      .select('COUNT(DISTINCT COALESCE(view.userId, view.ipAddress))', 'count')
      .where('view.carId = :carId', { carId })
      .getRawOne();

    return parseInt(result.count) || 0;
  }

  async getRecentViews(limit: number = 50): Promise<CarView[]> {
    return this.carViewRepository.find({
      order: { createdAt: 'DESC' },
      take: limit,
      relations: ['car', 'user'],
    });
  }

  async getUserViewHistory(userId: string, limit: number = 20): Promise<CarView[]> {
    return this.carViewRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
      take: limit,
      relations: ['car'],
    });
  }

  async getPopularCars(limit: number = 10): Promise<{ carId: string; viewCount: number }[]> {
    const result = await this.carViewRepository
      .createQueryBuilder('view')
      .select('view.carId', 'carId')
      .addSelect('COUNT(*)', 'viewCount')
      .groupBy('view.carId')
      .orderBy('viewCount', 'DESC')
      .limit(limit)
      .getRawMany();

    return result.map(row => ({
      carId: row.carId,
      viewCount: parseInt(row.viewCount),
    }));
  }
}